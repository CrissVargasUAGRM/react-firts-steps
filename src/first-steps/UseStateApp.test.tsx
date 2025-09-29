import { describe, test, expect } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { UseStateApp } from "./UseStateApp";

describe('Test UseStateApp component with useState', () => {
    test('Test initial state is 0', async() => {
        render(<UseStateApp/>);
        screen.debug();
        expect(screen.getByRole('heading', { level: 1 }).innerHTML).toBe('0');
    });

    test('Test increment and decrement buttons', () => {
        render(<UseStateApp/>);
        screen.debug();
        const [handleClickIncrement, handleClickDecrement] = screen.getAllByRole('button');
        fireEvent.click(handleClickIncrement);
        expect(screen.getByRole('heading', {level: 1}).innerHTML).toBe('1');
        fireEvent.click(handleClickDecrement);
        expect(screen.getByRole('heading', {level: 1}).innerHTML).toBe('0');
    });

    test('Test to function decrement not go below 0', () => {
        render(<UseStateApp/>);
        screen.debug();
        const handleClickDecrement = screen.getAllByRole('button')[1];
        fireEvent.click(handleClickDecrement);
        expect(screen.getByRole('heading', {level: 1}).innerHTML).toBe('0');
    });
});

