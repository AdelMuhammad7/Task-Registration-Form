import feet from "../../assets/image/feet.png";

function RightFootOfPanda() {
  return (
    <div className="absolute bottom-[-7%] right-20 translate-x-[-50%] w-5 rounded-2xl z-0">
      <img src={feet} alt="image" className="rounded-2xl" />
    </div>
  );
}

export default RightFootOfPanda;
