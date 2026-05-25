import CardFilme from "./components/CardFilme";

function App() {
  return (
    <div style={{
      display: "flex",
      gap: "20px",
      justifyContent: "center",
      flexWrap: "wrap",
      padding: "20px"
    }}>

      <CardFilme
        capa="https://i.imgur.com/MZV1Xzr.jpeg"
        titulo="Peaky Blinders"
        genero="Crime / Drama"
        ano="2013"
        nota="8.8"
        link="https://www.netflix.com/br/title/80002479"
      />

      <CardFilme
        capa="https://i.imgur.com/IStOnBp.png"
        titulo="Deadpool"
        genero="Ação"
        ano="2016"
        nota="8.0"
      />

    </div>
  );
}

export default App;