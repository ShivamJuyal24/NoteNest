import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function CallToAction() {
  return (
    <section className="relative bg-gradient-to-b from-neutral-50 via-white to-neutral-50 py-20 md:py-32 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-950">
      <div 
        aria-hidden="true" 
        className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"
      />
      <div 
        aria-hidden="true" 
        className="absolute left-1/2 top-0 -translate-x-1/2 m-auto h-[310px] w-[310px] rounded-full bg-blue-400 opacity-20 blur-[100px]"
      />

      <div className="relative mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-balance text-4xl font-semibold leading-tight tracking-tight text-neutral-900 md:text-5xl xl:text-6xl dark:text-white">
            Transform Your Productivity with
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-neutral-800 bg-clip-text text-transparent dark:to-neutral-200"> Smart Note-Taking</span>
          </h2>
          
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
            Streamline your workflow with our comprehensive note management platform. 
            Designed for professionals who demand efficiency and organization.
          </p>

          <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button 
              size="lg" 
              asChild 
              className="h-12 px-8 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-200 font-medium"
            >
              <Link href="/dashboard">
                View Notes
              </Link>
            </Button>

            
          </div>          
        </div>
      </div>
    </section>
  )
}