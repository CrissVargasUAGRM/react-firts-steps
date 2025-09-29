import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MyButton } from "./FirstStepsApp";

describe('FirstStepsApp', () => {
    test('Should be able to run the test', () => {
        const {container} = render(<MyButton/>);
        screen.debug();
        const button = container.querySelector('button');
        expect(button?.innerHTML).toContain('Cristhian');;
        console.log(button?.innerHTML);
    });

    test('Shoul generate a snapShot to template button', () => {
        const {container} = render(<MyButton />);
        expect(container).toMatchSnapshot();
    });
});