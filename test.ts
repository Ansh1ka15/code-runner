import { Runner, compilers } from "./src";

const result = await Runner.run(
  compilers.java,
  `
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello Java");
    }
}
`
);

console.log(result);