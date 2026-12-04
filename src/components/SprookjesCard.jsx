import "../App.css";

export default function SprookjesCard({ title, creatorName, image }) {
  return (
    <div className="card">
      {/* this card will be a link to other fairy tales,  This card will  contain a background image, a name , a title and a button */}
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>Made by {creatorName}</p>
      <button>Read {title}</button>
    </div>
  );
}
