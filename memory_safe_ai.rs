// Rust - Memory-Safe Gradient Descent Step (Baccalaureate 2027)
fn train_step(loss: f64, learning_rate: f64) -> Result<f64, &'static str> {
    if learning_rate <= 0.0 || learning_rate >= 1.0 {
        return Err("Learning rate must be between 0 and 1");
    }
    Ok((loss * (1.0 - learning_rate)).max(0.0001))
}

fn main() {
    let mut loss = 0.92;
    for epoch in 1..=5 {
        match train_step(loss, 0.18) {
            Ok(next_loss) => {
                loss = next_loss;
                println!("Epoch {} -> Loss: {:.4}", epoch, loss);
            }
            Err(e) => println!("Error: {}", e),
        }
    }
}
