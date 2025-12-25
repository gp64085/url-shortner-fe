import { useState, type FormEvent } from "react";
import Input from "../components/Input";
import Button from "../components/Button";
import Title from "../components/Title";

export default function HomePage() {
  const [url, setUrl] = useState("");

  const handleShortenUrl = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <div className="flex flex-col text-center h-full my-auto justify-center items-center">
      <div className="mx-auto bg-white shadow-xl rounded-2xl p-16 text-center">
        <h2 className="text-4xl font-bold mb-4 text-gray-900">
          Welcome to <Title />
        </h2>
        <p className="text-gray-500 mb-8">
          Simplify your links, track your reach.
        </p>

        <form
          onSubmit={handleShortenUrl}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Input
            type="url"
            placeholder="Paste a long URL here to shorten"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
          />
          <Button type="submit" className="py-4! text-lg">
            Shorten
          </Button>
        </form>
      </div>
    </div>
  );
}
