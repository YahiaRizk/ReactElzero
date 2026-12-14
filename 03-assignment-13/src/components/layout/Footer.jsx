const style = {
  textAlign: "center",
  backgroundColor: "#312e2e",
  color: "white",
  padding: "10px",
};

function Footer(props) {
  return <footer style={style}>{props.text}</footer>;
}

export default Footer;
