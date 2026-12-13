// Go (Golang) - Concurrent AI Worker Pool with Goroutines (Baccalaureate 2027)
package main

import "fmt"

func worker(id int, ch chan string) {
    ch <- fmt.Sprintf("Worker-%d processed 10,000 packets", id)
}

func main() {
    ch := make(chan string, 2)
    go worker(1, ch)
    go worker(2, ch)
    fmt.Println(<-ch)
    fmt.Println(<-ch)
}
