"use client";

export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-semibold">Contact</h1>
      <p className="mt-3 text-muted-foreground">
        This is a demo project. For feedback or questions, reach out via the
        links in the footer or open an issue in the repository.
      </p>

      <form className="mt-8 rounded-xl border border-border p-6 bg-card grid gap-4">
        <div className="grid gap-2">
          <label className="text-sm font-medium">Name</label>
          <input className="h-10 rounded-md border border-border px-3 bg-background" placeholder="Your name" />
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium">Email</label>
          <input type="email" className="h-10 rounded-md border border-border px-3 bg-background" placeholder="you@example.com" />
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium">Message</label>
          <textarea className="min-h-[120px] rounded-md border border-border px-3 py-2 bg-background" placeholder="How can we help?" />
        </div>
        <button type="button" className="inline-flex w-max items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-rose-500 to-fuchsia-600">
          Send Message
        </button>
      </form>
    </div>
  );
}