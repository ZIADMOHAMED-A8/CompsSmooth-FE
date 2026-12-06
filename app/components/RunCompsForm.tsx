"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
    ArrowRight,
    Calculator,
    Home,
    LockKeyhole,
    Search,
    ShieldCheck,
    TrendingUp,
} from "lucide-react";
import {
    useForm,
    type UseFormRegister,
} from "react-hook-form";
import {
    runCompsSchema,
    RunCompsInput,
    RunCompsFormValues,
} from "../schemas/runCompsSchema";
import { useSearchAddress } from "../hooks/useSearchAddress";
import { RunCompsResults } from "./RunCompsResults";
import { RunCompsResultsSkeleton } from "./RunCompsResultsSkeleton";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useIsAuthenticated } from "../auth/AuthStateProvider";
import { ActionError } from "../helpers/actionResult";
import { loginUrlFor } from "../helpers/redirectTarget";
import { UNAUTHENTICATED_STATUS } from "../helpers/authStatus";

export interface RunCompsInitialValues {
    address?: string;
    repairs?: number;
    desired_profit?: number;
}

/** "/" with the property in the query string, so login can bring the visitor straight back to it. */
function propertyReturnPath(values: RunCompsFormValues) {
    const params = new URLSearchParams({
        address: values.address,
        repairs: String(values.repairs),
        desired_profit: String(values.desired_profit),
    });
    return `/?${params.toString()}`;
}



export function RunCompsForm({
    initialValues,
}: {
    initialValues?: RunCompsInitialValues;
}) {
    const runComps = useSearchAddress();
    const isAuthenticated = useIsAuthenticated();
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RunCompsInput, unknown, RunCompsFormValues>({
        resolver: zodResolver(runCompsSchema),

        defaultValues: {
            address: initialValues?.address ?? "",
            repairs: initialValues?.repairs ?? 0,
            desired_profit: initialValues?.desired_profit ?? 0,
        },
    });

    function onSubmit(data: RunCompsFormValues) {
        // Running comps needs an account: never call the API for logged-out visitors,
        // send them to login and bring them back to this property afterwards.
        if (!isAuthenticated) {
            router.push(loginUrlFor(propertyReturnPath(data)));
            return;
        }

        runComps.mutate(data, {
            onError: (error) => {
                // Session expired between page load and submit.
                if (error instanceof ActionError && error.status === UNAUTHENTICATED_STATUS) {
                    router.push(loginUrlFor(propertyReturnPath(data)));
                }
            },
        });
    }

    return (
        <section className="rounded-[4px] border border-[#dce2e8] bg-white p-5">
            {/* Header */}
            <div className="mb-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#d97706]">
                    Algorithmic Valuation Engine
                </p>

                <h2 className="mt-1 text-[20px] font-semibold tracking-tight text-[#18212f]">
                    Underwrite any commercial or residential parcel in seconds
                </h2>

                <p className="mt-1 text-[12px] text-[#8a94a1]">
                    Enter the property details and acquisition assumptions.
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Address */}
                <div>
                    <label
                        htmlFor="address"
                        className="mb-1.5 block text-[12px] font-medium text-[#4f5b69]"
                    >
                        Property Address
                    </label>

                    <div className="flex h-10 overflow-hidden rounded-[4px] border border-[#cfd7df] bg-white focus-within:border-[#c96a00]">
                        <div className="flex flex-1 items-center gap-2 px-3">
                            <Search
                                size={14}
                                className="shrink-0 text-[#c96a00]"
                            />

                            <input
                                id="address"
                                type="text"
                                placeholder="Enter full address"
                                {...register("address")}
                                className="w-full bg-transparent text-[13px] text-[#263241] outline-none placeholder:text-[#a0a8b2]"
                            />
                        </div>
                    </div>

                    {errors.address && (
                        <p className="mt-1 text-[11px] text-red-500">
                            {errors.address.message}
                        </p>
                    )}
                </div>

                {/* Costs */}
                <div className="grid grid-cols-2 gap-3">
                    <MoneyInput
                        label="Repairs"
                        name="repairs"
                        register={register}
                        error={errors.repairs?.message}
                    />

                    <MoneyInput
                        label="Desired Profit"
                        name="desired_profit"
                        register={register}
                        error={errors.desired_profit?.message}
                    />
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    disabled={runComps.isPending}
                    className="
            flex h-9 w-full
            items-center justify-center gap-1.5
            rounded-[4px]
            bg-[#c96a00]
            text-[12px] font-semibold
            text-white
            transition
            hover:bg-[#b75f00]
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
                >
                    {runComps.isPending ? (
                        "Running Analysis..."
                    ) : !isAuthenticated ? (
                        <>
                            <LockKeyhole size={11} />
                            Log in to Run Comps
                        </>
                    ) : (
                        <>
                            Run Comp Model
                            <ArrowRight size={11} />
                        </>
                    )}
                </button>
                {runComps.isPending && (
                    <RunCompsResultsSkeleton />
                )}

                {runComps.isSuccess && runComps.data && (
                    <RunCompsResults result={runComps.data} />
                )}

                {runComps.isError && (
                    <p className="text-[12px] text-red-500">
                        {runComps.error.message}
                    </p>
                )}

                {!isAuthenticated && (
                    <p className="text-center text-[11px] text-[#8a94a1]">
                        Running comps requires a free account. You&apos;ll come right back to this
                        property after you log in.{" "}
                        <Link href="/#sample-report" className="font-medium text-[#c96a00] hover:underline">
                            View a sample report
                        </Link>
                    </p>
                )}

                {runComps.isIdle && <RunCompsPreview />}
            </form>
        </section>
    );
}

const previewItems = [
    {
        icon: TrendingUp,
        title: "ARV range",
        text: "Low, median and high after-repair value.",
    },
    {
        icon: Home,
        title: "Weighted comps",
        text: "Nearby sales scored by distance, size and age.",
    },
    {
        icon: ShieldCheck,
        title: "Confidence score",
        text: "How much the result can be trusted.",
    },
    {
        icon: Calculator,
        title: "Max offer (MAO)",
        text: "Your ceiling after repairs and profit.",
    },
];

function RunCompsPreview() {
    return (
        <div className="rounded-[4px] border border-dashed border-[#dce2e8] bg-[#fafbfc] p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9099a6]">
                What you&apos;ll get
            </p>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {previewItems.map(({ icon: Icon, title, text }) => (
                    <div key={title} className="flex gap-2.5">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] bg-white text-[#c96a00] ring-1 ring-[#e6e9ed]">
                            <Icon size={13} />
                        </span>

                        <div>
                            <p className="text-[12px] font-semibold text-[#263241]">
                                {title}
                            </p>
                            <p className="mt-0.5 text-[11px] leading-[1.45] text-[#8a94a1]">
                                {text}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

interface MoneyInputProps {
    label: string;
    name:
    | "repairs"
    | "desired_profit";
    register: UseFormRegister<RunCompsInput>;
    error?: string;
}

function MoneyInput({
    label,
    name,
    register,
    error,
}: MoneyInputProps) {
    return (
        <div>
            <label
                htmlFor={name}
                className="mb-1.5 block text-[12px] font-medium text-[#4f5b69]"
            >
                {label}
            </label>

            <div className="flex h-9 items-center rounded-[4px] border border-[#cfd7df] bg-white px-2.5 focus-within:border-[#c96a00]">
                <span className="mr-1 text-[12px] text-[#9aa2ad]">
                    $
                </span>

                <input
                    id={name}
                    type="number"
                    min="0"
                    step="any"
                    {...register(name)}
                    className="w-full bg-transparent text-[13px] outline-none"
                />
            </div>

            {error && (
                <p className="mt-1 text-[11px] text-red-500">
                    {error}
                </p>
            )}
        </div>
    );
}
