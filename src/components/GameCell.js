function GameCell(props) {
    const {cellNumber} = props;

    return (
        <div className={"gameCell " + (cellNumber > 0 ? "filled" : "") + (cellNumber > 0 ? " numberClass_" + cellNumber: "")}>
            <div className={"displayNumber"}>{cellNumber > 0 && cellNumber}</div>
        </div>
    );
}

export default GameCell;
