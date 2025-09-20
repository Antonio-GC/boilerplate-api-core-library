import { api, type ArgsProps, type ApiResponse } from "../../src/client";

const App = () => {
  const testApiOptions: ArgsProps = {
    url: "https://jsonplaceholder.typicode.com/posts/1",
    contentType: "application/json",
    defaultErr: "Failed to fetch data from JSONPlaceholder",
  };
  return <div>Hello World</div>;
};

export default App;
