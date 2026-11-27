export default function ContactPage() {
  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(data.get('subject'));
    const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`);
    window.location.href = `mailto:contact@elseodd.com?subject=${subject}&body=${body}`;
  };

  const fieldClass = 'w-full rounded-lg border border-[#CBD5E1] bg-white px-4 py-3 text-[#252B39] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF]';

  return (
    <section className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2684FF]">Contact the lab</p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#252B39] mt-3">Let's talk.</h1>
        <p className="text-lg text-[#747985] mt-4 leading-relaxed">
          Have a question, an idea, or something interesting to share? We'd love to hear from you.
        </p>
      </div>
      <div className="mt-10 max-w-2xl border-[1.5px] border-dashed border-[#CBD5E1] rounded-2xl p-6 sm:p-10 bg-[#F8FAFC]/50 notebook-dots">
        <div className="bg-white/95 rounded-xl p-6 sm:p-8 border border-[#E4E7EB]/80">
          <h2 className="text-xl font-bold text-[#252B39]">Send us a note</h2>
          <p className="text-[#747985] mt-2 leading-relaxed">Fill in the form to open a message in your email app, or email <a href="mailto:contact@elseodd.com" className="text-[#2684FF] hover:underline break-all">contact@elseodd.com</a> directly.</p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div><label htmlFor="contact-name" className="block text-sm font-semibold mb-2">Name</label><input id="contact-name" name="name" autoComplete="name" required className={fieldClass} /></div>
              <div><label htmlFor="contact-email" className="block text-sm font-semibold mb-2">Email</label><input id="contact-email" name="email" type="email" autoComplete="email" required className={fieldClass} /></div>
            </div>
            <div><label htmlFor="contact-subject" className="block text-sm font-semibold mb-2">Subject</label><input id="contact-subject" name="subject" required className={fieldClass} /></div>
            <div><label htmlFor="contact-message" className="block text-sm font-semibold mb-2">Message</label><textarea id="contact-message" name="message" rows="6" required className={fieldClass} /></div>
            <button type="submit" className="inline-flex items-center px-6 py-3 rounded-lg bg-[#2684FF] text-white font-medium hover:bg-[#1A73E8] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] focus-visible:ring-offset-2">Open email</button>
          </form>
        </div>
      </div>
    </section>
  );
}
