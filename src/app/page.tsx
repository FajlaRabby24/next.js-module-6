import ThemeSwitcher from "./components/ThemeSwitcher";

export default function Home() {
  return (
    <div className="p-4">
      <h1>Welcome to our Theme</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt vitae
        illum dolorem quos saepe tempora ullam eius porro fuga, repellat
        voluptas tenetur et fugit enim? Minima perferendis ratione modi?
        Quibusdam?
      </p>
      <ThemeSwitcher />
      <div className="border rounded-lg p-5 mt-10 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-200">
        <h3>About Theme</h3>
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempora quo
          laboriosam, exercitationem saepe dignissimos molestias architecto
          minima sint ut, mollitia id expedita veritatis suscipit aliquid iure
          amet nostrum eligendi adipisci.
        </p>
      </div>
    </div>
  );
}
