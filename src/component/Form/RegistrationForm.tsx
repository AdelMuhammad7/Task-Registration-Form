import type { RegistrationFormProps } from "../../types/Types";

function RegistrationForm({
  onSubmit,
  name,
  setName,
  email,
  setEmail,
  password,
  setPassword,
  confirmPassword,
  setConfirmPassword,
  handleCover,
  handleUncover,
}: RegistrationFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="py-5 px-6 sm:px-10 bg-background rounded-2xl flex flex-col gap-2 w-full relative z-0">
      {/* Name */}
      <div className="flex flex-col gap-1">
        <label
          htmlFor="name"
          className="font-semibold text-[14px] text-primary">
          User Name
        </label>
        <input
          type="text"
          id="name"
          className="border-b outline-none focus:border-main"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1">
        <label
          htmlFor="email"
          className="font-semibold text-[14px] text-primary">
          Email
        </label>
        <input
          type="email"
          id="email"
          className="border-b outline-none focus:border-main"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      {/* password */}
      <div className="flex flex-col gap-1">
        <label
          htmlFor="password"
          className="font-semibold text-[14px] text-primary">
          Password
        </label>
        <input
          type="password"
          id="password"
          className="border-b outline-none focus:border-main"
          onMouseEnter={handleCover}
          onMouseLeave={handleUncover}
          onFocus={handleCover}
          onBlur={handleUncover}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      {/* confirm password */}
      <div className="flex flex-col gap-1">
        <label
          htmlFor="confirmPassword"
          className="font-semibold text-[14px] text-primary">
          Confirm Password
        </label>
        <input
          type="password"
          id="confirmPassword"
          className="border-b outline-none focus:border-main"
          onMouseEnter={handleCover}
          onMouseLeave={handleUncover}
          onFocus={handleCover}
          onBlur={handleUncover}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
      </div>

      {/* register btn */}
      <button
        type="submit"
        className="bg-main text-white font-semibold px-4 py-2 mt-4 rounded-2xl cursor-pointer hover:bg-primary transition-colors">
        Register
      </button>
    </form>
  );
}

export default RegistrationForm;
