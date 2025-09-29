import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import { PropsExampleApp } from "./PropsMyButtonApp";

describe('PropsExampleApp component tests', () => {
    test('Test button with props is rendered', () => {
        render(<PropsExampleApp message="Hola" count={5} value={10} onClick={() => {}}/>);
        screen.debug();
        expect(screen.getByRole('button').innerHTML).toContain('Hola - 5 - 10');
    });
});