const selection = game.GetService("Selection"); //=> Selection
const signal = selection.SelectionChanged; //=> RBXScriptSignal<() => void>
const connection = signal.Connect(() => {}); //=> RBXScriptConnection
const once = signal.Once(() => {}); //=> RBXScriptConnection

// @ts-expect-error Argument of type
signal.Connect((instance: Instance) => {});

// @ts-expect-error Cannot assign to 'SelectionChanged' because it is a read-only property.
selection.SelectionChanged = signal;
