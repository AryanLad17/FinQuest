export default function Input({ label, name, value, onChange, placeholder, type = "text" }) {
  return (
    <div className="w-full">
      {label && (
        <label className="text-white/60 text-xs mb-1.5 block font-adultbody">
          {label}
        </label>
      )}
      <input
        name={name}
        value={value}
        onChange={onChange}
        type={type}
        placeholder={placeholder}
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3
                   text-white text-sm placeholder:text-white/30 outline-none
                   focus:border-vault-gold/60 focus:bg-white/8 transition-all
                   font-adultbody"
      />
    </div>
  );
}
