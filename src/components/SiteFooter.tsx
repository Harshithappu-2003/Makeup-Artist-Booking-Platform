export default function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 font-semibold text-lg">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 text-white">MA</span>
            <span>GlamBook</span>
          </div>
          <p className="text-sm text-muted-foreground mt-3 max-w-sm">
            Discover top makeup artists and book your glam in minutes.
          </p>
        </div>
        <div className="text-sm">
          <h3 className="font-medium mb-2">Links</h3>
          <ul className="space-y-1 text-muted-foreground">
            <li><a href="/">Home</a></li>
            <li><a href="/artists/bridal-makeup">Categories</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        <div className="text-sm">
          <h3 className="font-medium mb-2">Follow</h3>
          <p className="text-muted-foreground">Instagram • Pinterest • YouTube</p>
        </div>
      </div>
      <div className="text-xs text-muted-foreground border-t border-border py-4 text-center">
        © {new Date().getFullYear()} GlamBook. All rights reserved.
      </div>
    </footer>
  );
}