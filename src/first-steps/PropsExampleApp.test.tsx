import { describe, test, expect, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ProptsExampleApp } from "./PropsExampleApp";

const mockPropsExampleApp = vi.fn((_props: unknown) => {
    return <div data-testid="PropsExampleApp"/>
});

vi.mock('./PropsMyButtonApp', () => {
    return {
        PropsExampleApp: (props: any) => {
            mockPropsExampleApp(props);
            return (
                <button
                    data-testid="PropsExampleApp"
                    onClick={() => props.onCLick?.()}>
                    {props.message} 
                </button>
            );
        }
    }
});

describe('ProptsExampleApp component tests', () => {
    test('Test h1 is rendered', () => {
        render(<ProptsExampleApp/>);
        screen.debug();
        expect(screen.getByRole('heading', { level: 1 }).innerHTML).toBe('Counters que se van actualizar separadamente');
    });

    test('Test PropsExampleApp first button is rendered', () => {
        render(<ProptsExampleApp/>);
        screen.debug();
        const propsExampleAppComponents = screen.getAllByTestId('PropsExampleApp');
        expect(propsExampleAppComponents.length).toBe(3);
    });

    test('Test function handleClick is called when firts button es clicked', () => {
        console.log(render(<ProptsExampleApp/>));
        render(<ProptsExampleApp/>);
        screen.debug();
        const [incrementButton, decrementButton, resetButton] = screen.getAllByRole('button');
        fireEvent.click(incrementButton);
        expect(mockPropsExampleApp).toHaveBeenCalledWith(expect.objectContaining({value: 0, count: 0, message: "Click para enviar props"}));
        fireEvent.click(decrementButton);
        expect(mockPropsExampleApp).toHaveBeenCalledWith(expect.objectContaining({value: 0, count: 0, message: "Click para enviar props"}));
        fireEvent.click(resetButton);
        expect(mockPropsExampleApp).toHaveBeenCalledWith(expect.objectContaining({message: "Click para resetear"}));
    });
});

