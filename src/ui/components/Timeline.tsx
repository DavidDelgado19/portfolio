import { Fragment } from "react"

interface TimelineProps {
    steps: number;
    activeTimelineStep: number,
    setActiveTimelineStep: (step: number) => void;
    stepProgress: number;
    scrollToStep: (step: number) => void;
    children?: React.ReactNode;
}

interface TimelineStepProps {
    windowText?: string;
    title?: string;
    description?: Array<string>;
    preview?: string;
    topics?: Array<string>;
}

function Timeline({ steps, activeTimelineStep, setActiveTimelineStep, stepProgress, scrollToStep, children }: TimelineProps) {

    return (
        <div className="grid grid-cols-[auto_1fr] grid-rows-1 gap-x-6">
            <ol className="flex flex-col items-center gap-y-1 px-12 pt-12" role="navigation">
                {Array.from({ length: steps }).map((_, idx, arr) => (
                    <Fragment key={idx}>
                        <li 
                            className={`relative grid place-items-center size-12 rounded-lg shadow-lg cursor-pointer bg-gradient-to-br ${activeTimelineStep === idx ? 'from-red-500/80 to-purple-500/80 shadow-purple-500/30 scale-110' : 'scale-100'} ${activeTimelineStep > idx ? "from-red-500/50 to-purple-500/50 shadow-purple-500/20" : "from-gray-500/40 to-gray-600/40 scale-100"} transition-all duration-200`}
                            onClick={() => {
                                setActiveTimelineStep(idx)
                                scrollToStep(idx)
                            }}
                            role="button"
                            tabIndex={0}
                        >
                            <span className="text-xl font-bold font-mono text-soft-white">
                                0{idx + 1}
                            </span>
                        </li>
                        {idx < arr.length - 1 && (
                            <div className={`relative w-1 h-6 rounded-full ${activeTimelineStep === idx ? "bg-purple-500/20" : "bg-soft-white/10"}`}>
                                <div 
                                    className="absolute top-0 left-0 w-full h-4 bg-gradient-to-b to-red-500/80 from-purple-500/80 rounded-full" 
                                    style={{ height: activeTimelineStep > idx ? '100%' : activeTimelineStep === idx ? `${stepProgress * 100}%` : '0%' }}
                                />
                            </div>
                        )}
                    </Fragment>
                ))}
            </ol>

            {/* TIMELINE STEP CONTENT */}
            {children}
        </div>
    )
}

function TimelineStep({ windowText, title, description, preview, topics }: TimelineStepProps) {

    return (
        <div className="rounded-xl shadow-lg border border-soft-white/20 w-full">
            <div className="flex items-center justify-between px-8 py-3 rounded-t-xl bg-white/5 border-b border-soft-white/20">
                <div className="space-x-2">
                    <span className="inline-block size-3 rounded-full bg-red-500" />
                    <span className="inline-block size-3 rounded-full bg-yellow-500" />
                    <span className="inline-block size-3 rounded-full bg-green-500" />
                </div>
                {windowText && (
                    <p className="text-sm text-pale-white font-medium">{windowText}</p>
                )}
                <div className="w-13" /> {/* Placeholder for alignment */}
            </div>
            {/* Content */}
            <div className="relative p-8 rounded-b-xl">
                <img src="/assets/images/spotlight2.png" alt="Spotlight" className='absolute right-0 top-0 h-full opacity-50' />
                <div className="grid grid-cols-2 grid-rows-1 gap-x-6">
                    <video 
                        className="w-full my-auto object-contain rounded-lg bg-soft-white/10 shadow-2xl shadow-purple-500/20"
                        src={preview}
                        autoPlay loop muted
                    />
                    <div className="flex flex-col justify-center p-4">
                        <h3 className="text-2xl font-semibold text-soft-white mb-8">
                            {title}
                        </h3>
                        {description && description.map((p, idx) => (
                            <p key={idx} className="text-md font-normal text-soft-white mb-4">{p}</p>
                        ))}
                        <div className="flex flex-wrap gap-2 justify-start content-center mt-4">
                            {topics && topics.map((topic, idx) => (
                                <div key={idx} className="highlight-label flex items-center gap-2 px-3 py-2 text-xs rounded-full bg-soft-white/10">
                                    {topic}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <p className="text-md font-normal text-soft-white mt-8">
                    The full length MVP demonstration is&nbsp;
                    <a href="https://www.youtube.com/watch?v=igzgNeoq2Og" target="_blank" className="text-accent italian underline">available on YouTube</a>.
                </p> 
            </div>
        </div>
    )
}

export { Timeline, TimelineStep };
