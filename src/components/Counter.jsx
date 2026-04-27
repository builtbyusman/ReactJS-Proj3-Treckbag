export default function Counter({ totleNumberOfItem, numberOfItemsPacked }) {
    return (
        <>
        <p><b>{numberOfItemsPacked}</b>/ {totleNumberOfItem} items packed</p>
        </>
    );
}