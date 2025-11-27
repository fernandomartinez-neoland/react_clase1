type LoginProps = {
  titulo:string
};
export function LoginTitle(prop:LoginProps) {
  return (
    <>
      <h1>{prop.titulo}</h1>
    </>
  );
}
