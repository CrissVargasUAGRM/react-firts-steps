import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { TableProductsApp } from "./TableProductsApp";

describe('TableProductsApp tests', () => {
    test('Testing table rows', () => {
        screen.debug();
        const {container} = render(<TableProductsApp/>);
        expect(container.querySelector('table')?.querySelector('tbody')?.children.length).toBe(4);
    });

    test('Snapshot of TableProductsApp', () => {
        const {container} = render(<TableProductsApp/>);
        expect(container).toMatchSnapshot();
    });
});