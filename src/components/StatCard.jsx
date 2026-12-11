const StatCard = ({ title, value, icon: Icon, color, subtitle }) => {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>
        <Icon size={25} />
      </div>

      <div>
        <p>{title}</p>
        <h2>{value}</h2>
        <small>{subtitle}</small>
      </div>
    </div>
  );
};

export default StatCard;