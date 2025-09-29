import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { ButtonsPersonal } from "./PersonlaButtons";

describe('PersonlaButtons', () => {
    test('Should h1 contain Cristhian', () => {
        const {container} = render(<ButtonsPersonal/>);
        screen.debug();
        const h1 = container.querySelector('h1');
        expect(h1?.innerHTML).toContain('Cristhian');
        
        const img = container.querySelector('img');
        expect(img?.alt).toContain('Cristhian Gonzalez');
        
        const h2 = container.querySelector('h2');
        expect(h2?.innerHTML).toContain('Gonzalez');

        const button = container.querySelector('button');
        expect(button?.innerHTML).toContain('30');

        const buttonLogin = container.querySelectorAll('button')[1];
        expect(buttonLogin?.innerHTML).toContain('Login');
    })

    test('Shoul create a snatshop of PersonalButtons', () => {
        const {container} = render(<ButtonsPersonal />);
        expect(container).toMatchSnapshot();
    });
});