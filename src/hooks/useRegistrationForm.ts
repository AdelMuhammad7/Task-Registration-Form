import { useEffect, useState } from "react";

export function useRegistrationForm() {
  // make his hands cover his eyes
  const [isCoveringEyes, setIsCoveringEyes] = useState(false);
  const handleCover = () => setIsCoveringEyes(true);
  const handleUncover = () => setIsCoveringEyes(false);

  // input fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // alert message
  const [message, setMessage] = useState("");
  const [openMsg, setOpenMsg] = useState(false);
  const [msgType, setMsgType] = useState("error");

  // remove alert msg after 3 second
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setOpenMsg(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  // function to handel submit
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("");

    // make a validation of inputs
    if (!name)
      return (
        setOpenMsg(true), setMsgType("error"), setMessage("name is required")
      );
    if (!email)
      return (
        setOpenMsg(true), setMsgType("error"), setMessage("email is required")
      );

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email))
      return (
        setOpenMsg(true),
        setMsgType("error"),
        setMessage("please enter a valid email")
      );

    if (!password)
      return (
        setOpenMsg(true),
        setMsgType("error"),
        setMessage("password is required")
      );
    if (!confirmPassword)
      return (
        setOpenMsg(true),
        setMsgType("error"),
        setMessage("confirm password is required")
      );
    if (password !== confirmPassword)
      return (
        setOpenMsg(true),
        setMsgType("error"),
        setMessage("confirm password doesn't match")
      );

    // all fileds are correct
    setOpenMsg(true);
    setMsgType("success");
    setMessage("thanks for registration");
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
  };

  return {
    isCoveringEyes,
    handleCover,
    handleUncover,
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    message,
    openMsg,
    setOpenMsg,
    msgType,
    onSubmit,
  };
}
