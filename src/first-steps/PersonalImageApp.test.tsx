import { describe, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { PersonalImageApp } from "./PersonalImageApp";

describe('Should image render correctly', () => {
    test('check image src', () => {
        const {container} = render(<PersonalImageApp/>);
        screen.debug();
        const img = container.querySelector('img');
        expect(img?.alt).toBe('Imagen de ejemplo');
    });

    test('snapshot of PersonalImageApp', () => {
        const {container} = render(<PersonalImageApp/>);
        expect(container).toMatchSnapshot();
    });
});