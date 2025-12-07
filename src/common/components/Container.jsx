const Container = ({ children, className }) => {
  return (
    <div
      className={`
        w-full
        px-4             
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
