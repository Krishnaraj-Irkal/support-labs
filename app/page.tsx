import Link from "next/link"

const Home = () => {
  return (
    <main className="card home">
      <h1>Support Lab</h1>
      <p>Review a message and find the right team.</p>
      <Link href="/inbox">Open customer tickets</Link>
    </main>
  )
}

export default Home