import Link from "next/link";

export function FooterStatus() {
  return (
    <div className="mt-5 flex flex-col items-center">
      <p className="text-[14px] text-[#697890]">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-[#c96a00] hover:underline">
          Sign in
        </Link>
      </p>

    </div>
  );
}
