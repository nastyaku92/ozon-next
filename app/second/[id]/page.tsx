import Link from "next/link";

export default async function ID({params}: any) {
  const { id } = await params

  return (
    <>
        <strong>ID {id}</strong> <br />
        <Link href="/second">Second</Link>  <br />
        <Link href="/">HOme</Link>  
    </>
  );
}
