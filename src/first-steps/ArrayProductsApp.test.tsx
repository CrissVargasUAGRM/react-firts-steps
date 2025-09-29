import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import { ArrayProductsApp } from "./ArrayProductsApp";

describe('ArrayProductsApp tests', () => {
    test('Count of products should be 4', () => {
        const {container} = render(<ArrayProductsApp />);
        screen.debug();
        expect(container?.querySelectorAll('li').length).toBe(4);
    });

    test('Snapshot of ArrayProductsApp', () => {
        const {container} = render(<ArrayProductsApp />);
        expect(container).toMatchSnapshot();
    });
});
