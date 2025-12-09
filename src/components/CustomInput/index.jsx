
export default function CustomInput({ label, type, placeholder }) {
  return (
    <div className="space-y-2 flex flex-col">
      <label htmlFor="cardNumber" className="text-sm text-[#121721]">
        {label}
      </label>

      <input
        type={type}
        id="cardNumber"
        placeholder={placeholder}
        className="h-12 font-mono text-base
                  bg-white border border-[#e5e7eb]
                  rounded-md py-2 px-3 outline-none"
      />
    </div>
  );
}
