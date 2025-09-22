
interface Props {
    count?: number;
    value?: number;
    message: string;
    onClick: () => void;
} 

export const PropsExampleApp = (props: Props) => {
    return (
        <div>
            <button onClick={props.onClick}>
                {props.message} - {props.count} - {props.value}
            </button>
        </div>
    );
}
