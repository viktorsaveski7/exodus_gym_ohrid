// TrainerCard — grayscale image that becomes color on hover with name/role overlay
interface TrainerCardProps {
  name: string;
  role: string;
  image: string;
}

const TrainerCard = ({ name, role, image }: TrainerCardProps) => {
  return (
    <div className="group relative overflow-hidden bg-gym-card border border-gym-border hover:border-gym-red/50 transition-all duration-300">
      {/* Portrait image */}
      <div className="aspect-[3/4] overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
        />
      </div>

      {/* Info strip */}
      <div className="p-5">
        <h3 className="font-heading text-base font-semibold uppercase tracking-wide text-white leading-tight">
          {name}
        </h3>
        <p className="text-gym-red text-xs font-medium mt-1 leading-relaxed">{role}</p>
      </div>

      {/* Red bottom accent that slides in on hover */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gym-red scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />
    </div>
  );
};

export default TrainerCard;
