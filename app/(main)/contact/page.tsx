import ContactForm from "./_components/ContactForm"
import ContactHero from "./_components/ContactHero"
import ContactInfo from "./_components/ContactInfo"

const ContactPage = () => {
  return (
    <main>
      <ContactHero />
      {/* <ContactForm /> */}
      <section className="grid grid-cols-2 container mx-auto px-4 md:px-6 lg:px-0 my-16 gap-12 md:my-20">
        <ContactInfo/>
        <ContactForm/>
      </section>
    </main>
  )
}

export default ContactPage