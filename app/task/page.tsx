export default async function task() {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return (
    <>
      <h1>Hello Task Page</h1>
      
    </>
  );
}
