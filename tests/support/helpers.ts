// Import 'expect' for assertions and 'APIRequestContext' type for making HTTP requests from Playwright
import { expect, APIRequestContext } from '@playwright/test'
// Import the TaskModel interface to type the task parameter
import { TaskModel } from '../fixtures/task.model'

require('dotenv').config()

const BASE_API = process.env.BASE_API

// Export an async function that deletes a task by its name using the helper API endpoint
// Parameters: request (Playwright's API request context), taskName (string name of task to delete)
export async function deleteTaskByHelper(request: APIRequestContext, taskName: string) {
    // Send an HTTP DELETE request to the helper endpoint with the task name in the URL path
    // This endpoint is only available in non-production environments for test cleanup
    await request.delete(`${BASE_API}/helper/tasks/${taskName}`)
}

// Export an async function that creates a new task via the API
// Parameters: request (Playwright's API request context), task (TaskModel object with name and is_done properties)
export async function postTask(request: APIRequestContext, task: TaskModel) {
    // Send an HTTP POST request to create a new task, passing the task object as JSON in the request body
    const newTask = await request.post(`${BASE_API}/tasks`, { data: task })
    // Assert that the response status is successful (2xx range) - ok() returns true for status codes 200-299
    expect(newTask.ok()).toBeTruthy()
}
