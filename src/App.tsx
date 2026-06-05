import PandaLeftHand from "./component/Panda/PandaLeftHand";
import PandaRightHand from "./component/Panda/PandaRightHand";
import FaceOfPanda from "./component/Panda/FaceOfPanda";
import LeftFootOfPanda from "./component/Panda/LeftFootOfPanda";
import RightFootOfPanda from "./component/Panda/RightFootOfPanda";
import MessageAlert from "./component/Message Alert/MessageAlert";

import { useRegistrationForm } from "./hooks/useRegistrationForm";
import RegistrationForm from "./component/Form/RegistrationForm";

function App() {
  const {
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
  } = useRegistrationForm();

  return (
    <main className="h-screen flex items-center justify-center bg-main overflow-x-hidden relative px-4">
      <section className="relative w-full max-w-sm mx-auto">
        {/* Panda */}
        <FaceOfPanda />
        <LeftFootOfPanda />
        <RightFootOfPanda />
        <PandaLeftHand isCoveringEyes={isCoveringEyes} />
        <PandaRightHand isCoveringEyes={isCoveringEyes} />

        {/* Form */}
        <RegistrationForm
          onSubmit={onSubmit}
          name={name}
          setName={setName}
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          confirmPassword={confirmPassword}
          setConfirmPassword={setConfirmPassword}
          handleCover={handleCover}
          handleUncover={handleUncover}
        />
      </section>

      {/* Message Alert */}
      <MessageAlert
        message={message}
        openMsg={openMsg}
        setOpenMsg={setOpenMsg}
        msgType={msgType}
      />
    </main>
  );
}

export default App;
