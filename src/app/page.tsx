'use client';
import Image from "next/image";
import { FormEvent, useState } from "react";
import Markdown from "react-markdown";

export default function Home() {
  const [image, setImage] = useState<File | undefined>();
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState('No Result');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const form = e.currentTarget;
    const formData = new FormData();
    formData.append('image', form.image.files?.[0]);
    formData.append('prompt', form.prompt.value);

    const response = await fetch('/api/ai', {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();
    setResult(data.response);
    setIsLoading(false);
  }

  return (
    <div className="container flex flex-col items-center justify-center w-screen p-4 mx-auto">
      <h1 className="w-full mb-4 text-3xl font-semibold text-left text-gray-600">Gemini Image Understanding</h1>
      <div className="flex flex-col w-full gap-4 lg:flex-row">
        <form className="w-full lg:w-96" onSubmit={handleSubmit}>
          <label htmlFor="image" className="flex items-center justify-center w-full p-2 text-gray-500 border border-gray-400 border-dashed min-h-32 rounded-2xl">
            {
              image ? (
                <Image src={URL.createObjectURL(image)} alt="image" className="w-full rounded-xl" width={1920} height={1080} />
              ) : "Upload Image"
            }
            <input type="file" name="image" id="image" className="hidden" required onChange={(e) => setImage(e.target.files?.[0])} disabled={isLoading}/>
          </label>
          <div className="flex w-full p-2 mt-4 border border-gray-400 rounded-2xl">
            <input type="text" className="flex-1 w-full p-2 focus:outline-none disabled:opacity-50" placeholder="Ask Question" name="prompt" autoComplete="off" required disabled={isLoading} />
            <button type="submit" className="px-4 py-2 font-semibold text-white bg-blue-400 rounded-xl disabled:opacity-50" disabled={!image || isLoading}>{isLoading ? "Loading..." : "Ask"}</button>
          </div>
        </form>
        <div className="flex-1 w-full p-4 text-gray-600 border border-gray-400 rounded-2xl min-h-50">
          <h2 className="text-2xl font-semibold">Result</h2>
          <div className="mt-2 max-h-[60vh] overflow-y-scroll">
            <Markdown>{result}</Markdown>
          </div>
        </div>
      </div>
    </div>
  );
}
