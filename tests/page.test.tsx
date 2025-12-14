import Home from "@/app/page";
import { render } from "@testing-library/react";

test("renders hello", () => {
    const { getByText } = render(<Home />);
    const element = getByText(/hello/i);
    expect(element).toBeInTheDocument();
});