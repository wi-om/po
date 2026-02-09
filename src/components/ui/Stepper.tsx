
import React from 'react';
import { cn } from './base';
import { Check } from 'lucide-react';

interface Step {
    id: number;
    label: string;
}

interface StepperProps {
    steps: Step[];
    currentStep: number;
    onStepClick?: (stepId: number) => void;
}

export const Stepper: React.FC<StepperProps> = ({ steps, currentStep, onStepClick }) => {
    return (
        <div className="flex items-center justify-between w-full max-w-4xl mx-auto mb-8">
            {steps.map((step, index) => {
                const isCompleted = currentStep > step.id;
                const isCurrent = currentStep === step.id;

                return (
                    <div key={step.id} className="flex-1 flex items-center relative">
                        <div
                            className={cn(
                                "flex items-center justify-center w-8 h-8 rounded-full border-2 transition-colors duration-300 z-10 bg-white dark:bg-gray-800",
                                isCompleted ? "bg-green-500 border-green-500 text-white" :
                                    isCurrent ? "border-blue-500 text-blue-500" : "border-gray-300 text-gray-400"
                            )}
                            onClick={() => onStepClick && onStepClick(step.id)}
                        >
                            {isCompleted ? <Check className="w-4 h-4 text-white" /> : <span className="text-sm font-bold">{step.id}</span>}
                        </div>

                        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-40 text-center">
                            <span className={cn(
                                "text-xs font-medium uppercase tracking-wider",
                                isCurrent ? "text-blue-600" : isCompleted ? "text-green-600" : "text-gray-400"
                            )}>
                                {step.label}
                            </span>
                        </div>

                        {index !== steps.length - 1 && (
                            <div className={cn(
                                "flex-1 h-0.5 mx-2 transition-colors duration-300",
                                isCompleted ? "bg-green-500" : "bg-gray-200"
                            )} />
                        )}
                    </div>
                );
            })}
        </div>
    );
};
