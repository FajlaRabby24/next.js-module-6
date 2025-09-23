import dynamic from "next/dynamic";

const DynamicHeader = dynamic(() => import("../components/HeavyComponent"), {
  loading: () => <p>Loading....</p>,
});

const DashboardPage = () => {
  return (
    <div>
      <h1>Dashboard page</h1>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Qui distinctio
        rem doloremque numquam nostrum iusto recusandae laborum eligendi. Labore
        sequi autem temporibus? Repudiandae dolore similique quae enim nemo eos
        eius?
      </p>
      <DynamicHeader />
      <div className="mt-6">
        <h1>Others dashbaord content</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab,
          reiciendis ad quam sint alias facere error eligendi natus unde ipsam a
          minus adipisci magnam voluptatem reprehenderit odit necessitatibus
          quaerat iste?
        </p>
      </div>
    </div>
  );
};

export default DashboardPage;
