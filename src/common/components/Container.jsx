const Container = ({ children, className }) => {
  return (
    <div
      className={`
        w-full
        px-4             /* mobile padding */
        max-w-full
        mx-auto
        ${className || ""}
      `}
    >
      {children}
    </div>
  );
};

export default Container;
