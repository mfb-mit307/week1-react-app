import LikeButton from "./LikeButton";
function TechCard({ name, category, description }) {
 return (
 <article className="tech-card">
 <h2>{name}</h2>
 <p className="category">{category}</p>
 <p>{description}</p>
 <LikeButton />
 </article>
 );
}
export default TechCard;