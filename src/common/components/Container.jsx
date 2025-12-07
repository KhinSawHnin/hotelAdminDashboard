const Container = ({ children, className }) => {
  return (
    <div
      className={`
        w-full
        px-4
        mx-auto
        ${className || ""}
      `}
    >
      {children}
    </div>
  );
};

export default Container;
