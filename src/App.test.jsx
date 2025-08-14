import { expect, test } from "vitest";
import '@testing-library/jest-dom'
import App from "./App";
import { fireEvent, render, screen } from "@testing-library/react";

test('renders App', () => {
    render(<App></App>)
    const header = screen.getByText('Todolist')
    expect(header).toBeInTheDocument()
})

test('add todo', () => {
    render(<App></App>)
    const desc = screen.getByPlaceholderText('Description')
    fireEvent.change(desc, { target: {value: 'Go to coffee'}})
    const date = screen.getByPlaceholderText('Date')
    fireEvent.change(date, { target: {value: '29.12.2023'}})
    const status = screen.getByPlaceholderText('Status')
    fireEvent.change(status, { target: {value: 'Open'}})
    const button = screen.getByText('Add')
    fireEvent.click(button)

    const table = screen.getByRole('table')
    expect(table).toHaveTextContent('Go to coffee')
})