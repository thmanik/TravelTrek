import { useLoaderData } from "react-router-dom";

const Update = () => {
  const chocolate = useLoaderData();

  const { name } = chocolate;

  return (
    <div>
      <p>{name}</p>
    </div>
  );
};

export default Update;
