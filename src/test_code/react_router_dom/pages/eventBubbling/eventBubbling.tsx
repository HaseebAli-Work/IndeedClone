export function EventBubblingDemo() {
    const handleGrandparentClick = () => {
        console.log('Grandparent clicked');
    };

    const handleParentClick = () => {
        console.log('Parent clicked');
    };

    const handleChildClick = () => {
        console.log('Child clicked');
    };

    return (
        <div>
            <div className="grandparent grid m-[20px]" onClick={handleGrandparentClick}>
                Grandparent
                <div className="parent grid m-[20px]" onClick={handleParentClick}>
                    Parent
                    <div className="child grid m-[20px]" onClick={handleChildClick}>
                        Child - Click Me!

                    </div>
                </div>
            </div>
            <StopPropagationExample />
        </div>
    );
}

function StopPropagationExample() {
    const handleChildClick = (event: any) => {
        event.stopPropagation(); // 🛑 Stop bubbling
        console.log('Child clicked - propagation stopped');
    };

    const handleParentClick = () => {
        console.log('This will NOT run when child is clicked');
    };

    return (
        <div className="parent grid m-[20px]" onClick={handleParentClick}>
            Parent
            <button className="child grid m-[20px]" onClick={handleChildClick}>
                Click Me (Won't bubble to parent)
            </button>
        </div>
    );
}

