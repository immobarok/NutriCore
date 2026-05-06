import { Loader2 } from "lucide-react";

const loading = () => {
  return (
    <section className="w-full bg-[#fafaf8] py-12 md:py-20 pt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-0 flex items-center justify-center h-[90vh]">
        <Loader2 className="animate-spin w-16 h-16 text-[#1a3c1a]" />
      </div>
    </section>
  )
}
export default loading