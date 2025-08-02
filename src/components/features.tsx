import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Settings2, Sparkles, Zap } from 'lucide-react'
import { ReactNode } from 'react'

export default function Features() {
    return (
        <section className="relative bg-gradient-to-b from-white via-neutral-50 to-white py-20 md:py-32 dark:from-neutral-900 dark:via-neutral-950 dark:to-neutral-900">
            <div 
                aria-hidden="true" 
                className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"
            />
            <div 
                aria-hidden="true" 
                className="absolute left-1/2 top-0 -translate-x-1/2 m-auto h-[310px] w-[310px] rounded-full bg-blue-400 opacity-20 blur-[100px]"
            />

            <div className="relative mx-auto max-w-4xl px-6">
                <div className="mx-auto max-w-3xl text-center">
                    <div className="group inline-flex items-center gap-3 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 transition-all hover:border-blue-300 hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300 dark:hover:border-blue-700 dark:hover:bg-blue-900">
                        <span className="flex items-center gap-1">
                            <Sparkles className="size-4" />
                            Core Features
                        </span>
                    </div>
                    <h2 className="mt-8 text-balance text-5xl font-bold leading-tight tracking-tight text-neutral-900 md:text-6xl xl:text-7xl dark:text-white">
                        Everything you need to
                        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> take better notes</span>
                    </h2>
                    <p className="mx-auto mt-8 max-w-2xl text-xl leading-relaxed text-neutral-600 dark:text-neutral-400">
                        Whether it's a quick idea or a detailed plan, your notes stay organized, accessible, and collaborative.
                    </p>
                </div>

                <div className="mx-auto mt-20 grid max-w-4xl gap-8 md:grid-cols-3">
                    <Card className="group relative overflow-hidden border border-neutral-200 bg-white shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 dark:border-neutral-800 dark:bg-neutral-900">
                        <CardHeader className="relative pb-4">
                            <CardDecorator>
                                <Zap className="size-6 text-blue-600 dark:text-blue-400" aria-hidden />
                            </CardDecorator>
                            <h3 className="mt-6 text-xl font-semibold text-neutral-900 dark:text-white">Quick & Organized</h3>
                        </CardHeader>
                        <CardContent>
                            <p className="text-neutral-600 dark:text-neutral-400">Create, sort, and find your notes in seconds. Stay focused with minimal clutter and smart grouping.</p>
                        </CardContent>
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent from-35% to-neutral-50/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:to-neutral-950/80" />
                    </Card>

                    <Card className="group relative overflow-hidden border border-neutral-200 bg-white shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 dark:border-neutral-800 dark:bg-neutral-900">
                        <CardHeader className="relative pb-4">
                            <CardDecorator>
                                <Settings2 className="size-6 text-blue-600 dark:text-blue-400" aria-hidden />
                            </CardDecorator>
                            <h3 className="mt-6 text-xl font-semibold text-neutral-900 dark:text-white">Full Control</h3>
                        </CardHeader>
                        <CardContent>
                            <p className="text-neutral-600 dark:text-neutral-400">Edit, delete, or organize however you like. Your notes, your structure, with complete control over content.</p>
                        </CardContent>
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent from-35% to-neutral-50/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:to-neutral-950/80" />
                    </Card>

                    <Card className="group relative overflow-hidden border border-neutral-200 bg-white shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 dark:border-neutral-800 dark:bg-neutral-900">
                        <CardHeader className="relative pb-4">
                            <CardDecorator>
                                <Sparkles className="size-6 text-blue-600 dark:text-blue-400" aria-hidden />
                            </CardDecorator>
                            <h3 className="mt-6 text-xl font-semibold text-neutral-900 dark:text-white">Smart Suggestions</h3>
                        </CardHeader>
                        <CardContent>
                            <p className="text-neutral-600 dark:text-neutral-400">AI-powered tips help you improve clarity, find duplicates, and organize faster than ever.</p>
                        </CardContent>
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent from-35% to-neutral-50/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:to-neutral-950/80" />
                    </Card>
                </div>
            </div>
        </section>
    )
}

const CardDecorator = ({ children }: { children: ReactNode }) => (
    <div className="relative mx-auto size-20 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-lg transition-all duration-300 group-hover:shadow-xl dark:border-neutral-800 dark:bg-neutral-900">
        <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:8px_8px]"
        />
        
        <div className="relative flex h-full w-full items-center justify-center">
            {children}
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-b from-transparent from-35% to-neutral-50/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:to-neutral-950/80" />
    </div>
)