import image from "../../assets/image/image.png";
function FaceOfPanda() {
  return (
    <div className="absolute top-[-26%] left-[50%] translate-x-[-50%] w-25 rounded-2xl z-10">
      <img src={image} alt="image" className="rounded-2xl" />
    </div>
  );
}

export default FaceOfPanda;
