export function toggleValue<Value>(values: readonly Value[], value: Value) {
  return values.includes(value) ? values.filter((held) => held !== value) : [...values, value];
}
