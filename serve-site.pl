#!/usr/bin/env perl
use strict;
use warnings;
use FindBin;
use IO::Socket::INET;
use Cwd qw(realpath);
use Encode qw(encode);
use Time::HiRes ();

# Local preview of every rendered page, plus the site's CSS, fonts and assets.
# No dependencies; watches rendered HTML for automatic browser refresh.
# Usage: perl serve-site.pl [port]
my $port = shift // 8080;
die "Usage: $0 [port]\n" if @ARGV || $port !~ /\A\d+\z/ || $port < 1024 || $port > 65535;
my $root = realpath($FindBin::Bin);
my $server = IO::Socket::INET->new(LocalAddr => '127.0.0.1', LocalPort => $port,
    Listen => 16, ReuseAddr => 1) or die "Cannot listen on port $port: $!\n";
$| = 1;
$SIG{PIPE} = 'IGNORE';
print "Serving rendered pages and site assets at http://localhost:$port\n";
my %mime = (html => 'text/html; charset=utf-8', css => 'text/css; charset=utf-8',
    js => 'text/javascript; charset=utf-8', json => 'application/json',
    svg => 'image/svg+xml', png => 'image/png', jpg => 'image/jpeg', jpeg => 'image/jpeg',
    webp => 'image/webp', gif => 'image/gif', ico => 'image/x-icon',
    woff => 'font/woff', woff2 => 'font/woff2', wasm => 'application/wasm',
    mp4 => 'video/mp4', webm => 'video/webm');
while (my $client = $server->accept) {
    eval { serve_request($client); };
    alarm 0;
    warn $@ if $@;
    close $client;
}
sub serve_request {
    my ($client) = @_;
        local $SIG{ALRM} = sub { die "Request timeout\n" };
        alarm 5;
        binmode $client;
        my $line = <$client> // '';
        my ($method, $path) = $line =~ /\A(GET|HEAD) (\S+) HTTP\/1\.[01]\r?\n\z/;
        while (my $header = <$client>) { last if $header =~ /^\r?\n$/; }
        alarm 0;
        if (!defined $path) { reply($client, '400 Bad Request', 'text/plain', 'Bad request', 0); return; }
        $path =~ s/\?.*//;
        $path =~ s/%([0-9a-fA-F]{2})/chr(hex($1))/ge;
        my $head = $method eq 'HEAD';
        if ($path =~ /\0|\\/ || grep { $_ eq '..' } split '/', $path) {
            reply($client, '403 Forbidden', 'text/plain', 'Forbidden', $head); return;
        }
        $path = '/index.html' if $path eq '/';
        my $candidate = $path =~ m{\A/(?:assets/|fonts/|[^/]+\.css\z)}
            ? "$root$path" : "$root/rendered$path";
        $candidate .= '.html' if !-f $candidate && -f "$candidate.html";
        my $file = realpath($candidate);
        if (!defined($file) || index($file, "$root/") != 0 || !-f $file) {
            reply($client, '404 Not Found', 'text/plain', 'Not found', $head); return;
        }
        if ($file =~ /\.html\z/) {
            my @stat = Time::HiRes::stat($file);
            my $version = "$stat[9]-$stat[7]";
            open my $html, '<:raw', $file or die "$file: $!\n";
            local $/;
            my $body = <$html>;
            close $html;
            my $reload = qq{<script>
(() => {
    const version = "$version";
    async function check() {
        try {
            const response = await fetch(location.href, {method: "HEAD", cache: "no-store"});
            if (response.ok && response.headers.get("X-Preview-Version") !== version) {
                location.reload();
                return;
            }
        } catch (_) {}
        setTimeout(check, 1000);
    }
    setTimeout(check, 1000);
})();
</script>};
            $body =~ s{</head>}{$reload</head>};
            print {$client} "HTTP/1.1 200 OK\r\nContent-Type: text/html; charset=utf-8\r\nContent-Length: " . length($body)
                . "\r\nX-Preview-Version: $version\r\nCache-Control: no-store\r\nConnection: close\r\n\r\n";
            print {$client} $body unless $head;
            return;
        }
        open my $fh, '<:raw', $file or die "$file: $!\n";
        my ($extension) = $file =~ /\.([^.]+)$/;
        my $type = $mime{$extension // ''} // 'application/octet-stream';
        print {$client} "HTTP/1.1 200 OK\r\nContent-Type: $type\r\nContent-Length: " . (-s $fh)
            . "\r\nCache-Control: no-store\r\nConnection: close\r\n\r\n";
        unless ($head) { while (read $fh, my $chunk, 65536) { print {$client} $chunk; } }
        close $fh;
}
sub reply {
    my ($client, $status, $type, $body, $head) = @_;
    $body = encode('UTF-8', $body);
    print {$client} "HTTP/1.1 $status\r\nContent-Type: $type\r\nContent-Length: " . length($body)
        . "\r\nCache-Control: no-store\r\nConnection: close\r\n\r\n";
    print {$client} $body unless $head;
}
