// Sample data generator for testing
// Run this in browser console to add more test data

export const sampleNames = [
  'John Doe', 'Jane Smith', 'Bob Johnson', 'Alice Brown', 'Charlie Wilson',
  'Sarah Davis', 'Michael Lee', 'Emily Taylor', 'David Martinez', 'Lisa Anderson',
  'Tom Wilson', 'Emma Thomas', 'James Garcia', 'Olivia Robinson', 'William Clark'
];

export const sampleEmails = (name: string) => {
  const nameParts = name.toLowerCase().split(' ');
  return `${nameParts[0]}@example.com`;
};

export const sampleRoles = ['Developer', 'Designer', 'Manager', 'Analyst', 'Engineer', 'Architect'];

export const sampleDepartments = ['Engineering', 'Design', 'Operations', 'Analytics', 'Sales', 'Marketing'];

export const sampleLocations = [
  'New York', 'San Francisco', 'Chicago', 'Austin', 'Seattle',
  'Boston', 'Los Angeles', 'Miami', 'Denver', 'Portland'
];

export const generateRandomAge = () => Math.floor(Math.random() * 30) + 22;

export const generateSampleRow = (index: number) => ({
  id: `sample-${Date.now()}-${index}`,
  name: sampleNames[index % sampleNames.length],
  email: sampleEmails(sampleNames[index % sampleNames.length]),
  age: generateRandomAge(),
  role: sampleRoles[Math.floor(Math.random() * sampleRoles.length)],
  department: sampleDepartments[Math.floor(Math.random() * sampleDepartments.length)],
  location: sampleLocations[Math.floor(Math.random() * sampleLocations.length)],
});

export const generateSampleData = (count: number = 50) => {
  return Array.from({ length: count }, (_, i) => generateSampleRow(i));
};
